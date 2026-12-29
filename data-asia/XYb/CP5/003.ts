import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "シェイミ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "グラシデアの花が 咲く 季節 感謝の 心を 届けるために 飛び立つと 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アロマセラピー" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「30」回復する。" },
		},
		{
			name: { ja: "マジカルリーフ" },
			damage: "40+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加し、このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560377,
				tcgplayer: 606048,
			},
		},
	],
	rarity: "None",
	dexId: [492],
}

export default card
