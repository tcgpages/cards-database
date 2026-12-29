import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ウリムー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "鼻先を こすりあわせ 地面を 掘りながら エサを 探している。 たまに 温泉を 掘り当てる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にどずつき" },
			damage: "20×",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568555,
				tcgplayer: 601569,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568555,
				tcgplayer: 601569,
			},
		},
	],
	rarity: "Common",
	dexId: [220],
}

export default card
