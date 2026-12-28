import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "タマタマ" },
	illustrator: "Iori Suzuki",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "タマタマだけに 伝わる テレパシーを 出し合っているので どんなときでも ６匹 集まれる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801231,
				tcgplayer: 630158,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [102],
}

export default card
