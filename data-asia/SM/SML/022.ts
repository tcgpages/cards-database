import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "トゲデマル" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "１４本の 背中の ハリの 毛は びっくりしたり 興奮することが あると 勝手に 逆立ってしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんきショック" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564716,
				tcgplayer: 596502,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [777],
}

export default card
