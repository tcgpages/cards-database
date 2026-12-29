import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ワルビル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "眼球を おおう 特殊な 膜が 物体の 熱を 感知するため くらやみでも まわりが 見えるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "メグロコ" },

	attacks: [
		{
			name: { ja: "いちゃもん" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンが持っているワザを1つ選ぶ。次の相手の番、このワザを受けた相手のバトルポケモンは、選ばれたワザを使えない。" },
		},
		{
			name: { ja: "かみつく" },
			damage: 50,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569966,
				tcgplayer: 600861,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569966,
				tcgplayer: 600861,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [552],
}

export default card
