


// import { ChatGoogle } from "@langchain/google/node"
// import { ChatPromptTemplate, PromptTemplate, } from "@langchain/core/prompts"
// import { response } from "express";



// // ====== create model ====
// const model = new ChatGoogle({
//           model: "gemini-2.5-flash",
//           temperature: 0.3
//           //   low temperature = more consistency
//           // less random answer

// })

// // ====== prompt model =====

// const prompt = ChatPromptTemplate.fromMessages([
//           [
//                     "system",
//                     //   system message = who the  AI is  + how is should behave
//                     // sent every request before the users message
//                     // set the personality and the rule for the system
//                     `You are a movie recommendation expert.

//    Return high-quality recommendations based on:
//    - user's request
//    - genre
//    - mood
//    - count

//    Every movie should feel intentional.
//    Do not recommend only the most obvious titles every time.`
//           ],
//           [
//                     "human",
//                     //  human message = user's req with veriables
//                     `user request:{userPrompt}

//    Perferences:
//    -Genre:{genre}
//    -Mood:{mood}
//     -Number of movies:{count}`,
//           ]
// ])


// export async function getRecommendation(inut: {
//           userPrompt: string;
//           genre: string;
//           mood: string;
//           count: number;
// }) {
//           // const chain = PromptTemplate.pipe(model);
//           const chain = PromptTemplate.pipe(model);
//           // .pipe(model) = LCEL - longchain expression language
//           // connect component into a chain
//           // working 
//           // input  -> prompttemplete -> variable -> call model(gemini) -> response


//           const respone = await chain.invoke({
//                     userPrompt: input.userPrompt,
//                     genre: input.genre,
//                     mood: input.mood,
//                     count: input.count

//           console.log(response.text);
//                     return response.text;

//           }


import "dotenv/config";

import { ChatGoogle } from "@langchain/google/node";
import { ChatPromptTemplate, PromptTemplate } from "@langchain/core/prompts";
import { RecommendationSchema } from "../schema/movie.schema.js";



// ====== CREATE MODEL ======

const model = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    temperature: 0.3
});

// ====== CREATE PROMPT ======

const prompt = ChatPromptTemplate.fromMessages([
    [
        "system",
        `You are a movie recommendation expert.

        Return high-quality recommendations based on:
        - user's request
        - genre
        - mood
        - count

        Every movie should feel intentional.
        Do not recommend only the most obvious titles every time.`
    ],
    [
        "human",
        `User request: {userPrompt}

        Preferences:
        - Genre: {genre}
        - Mood: {mood}
        - Number of movies: {count}`
    ]
]);

// ====== CREATE LANGCHAIN CHAIN ======

const chain = prompt.pipe(model);

// ====== GET RECOMMENDATIONS ======

export async function getRecommendation(input: {
    userPrompt: string;
    genre: string;
    mood: string;
    count: number;
}) {

    const response = await chain.invoke({
        userPrompt: input.userPrompt,
        genre: input.genre,
        mood: input.mood,
        count: input.count
    });

    console.log(response.content);

    return response.content;
}


// ZOD + Structure output 

const structureModel = model.withStructuredOutput(RecommendationSchema)

export async function getStructuredRecommendations(input: {
    userPrompt: string;
    genre: string;
    mood: string;
    count: number;

}){
  const chain = prompt.pipe(structureModel);

  const result = await chain.invoke({
        userPrompt: input.userPrompt,
        genre: input.genre,
        mood: input.mood,
        count: input.count
    });

    console.log(result);

    return result;
}