// - Validate incoming request data.
// - Require subject, description and creatorId when creating a ticket.
// - Set status to OPEN by default.
// - Set priority to MEDIUM by default.
// - Return appropriate HTTP status codes.
// - Handle invalid IDs and database errors.
// - Include the creator and messages when fetching an individual ticket.
// - Add pagination to the list endpoint.

export const getTickets = async(req : Request, res : Response) => {
    try{
        const {subject, description : String, creatorId} = req.body;

        if(!subject || !description){
            return res.status(400).json({
                message: "incomplete/missing deatails."
            })
        }

        if(subject !== typeof(String) || description !== typeof(String)){

        }
    }
}