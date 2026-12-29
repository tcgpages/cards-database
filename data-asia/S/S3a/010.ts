import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "シェイミ" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "グラシデアの花が 咲く 季節 感謝の 心を 届けるために 飛び立つと 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "やどりぎのタネ" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "はなはこび" },
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンと、ついているすべてのカードを、すべてウラにして切り、相手の山札の下にもどす。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571970 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [492],
}

export default card
