import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "バニプッチ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "朝日の エネルギーを 浴びた つららが ポケモンに なった。 雪に 体を 埋めて 眠る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かたまる" },
			cost: ["Water"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "スノーアイス" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563336,
				tcgplayer: 604052,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563336 },
		},
	],
	rarity: "Common",
	dexId: [582],
}

export default card
