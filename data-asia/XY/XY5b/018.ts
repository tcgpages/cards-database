import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ドジョッチ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "ヒゲは 優秀な レーダー。 濁った 水の 中でも ヒゲを 使って エサを 見つけ出す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずかけ" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563772,
				tcgplayer: 603729,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563772,
				tcgplayer: 603729,
			},
		},
	],
	rarity: "Common",
	dexId: [339],
}

export default card
