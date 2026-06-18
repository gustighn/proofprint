#![no_std]
use soroban_sdk::{contract, contractimpl, Address, Env, String};

#[contract]
pub struct ProofPrintContract;

#[contractimpl]
impl ProofPrintContract {
    // Register a new proof
    pub fn register_proof(
        env: Env,
        creator: Address,
        content_hash: String,
        metadata_hash: String,
    ) -> u32 {
        creator.require_auth();
        
        // Generate a simple ID based on ledger sequence for MVP
        let proof_id = env.ledger().sequence();
        
        // Store the proof data: (creator, content_hash, metadata_hash, witness_count)
        env.storage().persistent().set(
            &proof_id,
            &(creator, content_hash, metadata_hash, 0u32),
        );
        
        proof_id
    }

    // Add witness vote (simplified for MVP)
    pub fn add_witness(
        env: Env,
        witness: Address,
        proof_id: u32,
        _vote: bool, // true = verified, false = suspicious
    ) {
        witness.require_auth();
        
        // Retrieve current proof data
        let proof_data: Option<(Address, String, String, u32)> = env.storage().persistent().get(&proof_id);
        
        if let Some((creator, content_hash, metadata_hash, mut witnesses)) = proof_data {
            witnesses += 1;
            
            // Update storage with new witness count
            env.storage().persistent().set(
                &proof_id,
                &(creator, content_hash, metadata_hash, witnesses),
            );
            
            // In a full implementation, we would transfer XLM from a reward pool to the witness here
            // using the token interface.
        } else {
            panic!("Proof not found");
        }
    }

    // Query trust score
    pub fn get_trust_score(env: Env, proof_id: u32) -> u32 {
        let proof_data: Option<(Address, String, String, u32)> = env.storage().persistent().get(&proof_id);
        
        if let Some((_, _, _, witnesses)) = proof_data {
            // Simplified calculation: max 100
            (witnesses * 3).min(100)
        } else {
            0
        }
    }
}
