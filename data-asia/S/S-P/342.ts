import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "デデンネGX" },
	illustrator: "PLANETA Igarashi",
	category: "Pokemon",
	hp: 160,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "デデチェンジ" },
			effect: {
				ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。自分の手札をすべてトラッシュし、山札を6枚引く。この番、すでに別の「デデチェンジ」を使っていたなら、この特性は使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "バチバチ" },
			damage: 50,
			cost: ["Lightning", "Colorless"],
		},
		{
			name: { ja: "ビリリターンGX" },
			damage: 50,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のバトルポケモンをマヒにする。このポケモンと、ついているすべてのカードを、手札にもどす。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 597507,
				cardmarket: 696009,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [702],
}

export default card
