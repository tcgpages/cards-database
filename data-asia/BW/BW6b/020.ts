import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "エレブー" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "エレブーに 雷を 貯めこませ いつでも 使えるように する 研究が 進められている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "けたぐり" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
		},
		{
			name: { ja: "マグネブラスト" },
			damage: 50,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568434,
				tcgplayer: 601616,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568434,
				tcgplayer: 601616,
			},
		},
	],
	rarity: "Common",
	dexId: [125],
}

export default card
