import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "セレビィ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "時間を 越える 力を 使う。 平和な 時代にだけ 姿を 見せると 言われている。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）ストップ" },
			effect: { ja: "このポケモンは、相手のポケモンからの特性の効果を受けない。" },
		},
		{
			type: "Ability",
			name: { ja: "ときをかける" },
			effect: {
				ja: "このポケモンがきぜつしたとき、自分はコインを1回投げる。オモテなら、相手はサイドをとれず、このポケモンと、ついているすべてのカードを、自分の山札にもどす。そして山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "スパークルマイン" },
			cost: ["Grass"],
			effect: { ja: "相手のポケモン全員に、ダメカンをそれぞれ1個ずつのせる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602047,
				cardmarket: 553429,
			},
		},
	],
	rarity: "Promo",
	dexId: [251],
}

export default card
