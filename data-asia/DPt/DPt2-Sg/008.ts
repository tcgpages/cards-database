import { Card } from "../../../interfaces"
import Set from "../DPt2-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ドサイドン四" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],
	stage: "Basic",
	level: 55,

	attacks: [
		{
			name: { ja: "ダブルラリアット" },
			damage: "30×",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×30ダメージ。" },
		},
		{
			name: { ja: "がんせきおとし" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 608781 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608781 },
		},
	],
	rarity: "None",
	dexId: [464],
	suffix: "SP",
}

export default card
