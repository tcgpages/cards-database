import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ネクロズマGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ひかりのおわり" },
			effect: { ja: "このポケモンは無ポケモンから、ワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "プリズムバースト" },
			damage: "10+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている超エネルギーをすべてトラッシュし、その枚数×60ダメージ追加。" },
		},
		{
			name: { ja: "ブラックレイGX" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の「ポケモンGX・EX」全員に、それぞれ100ダメージ。このワザのダメージは弱点・抵抗力を計算しない。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598297,
				cardmarket: 469659,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [800],
}

export default card
