import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "マケンカニ" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "硬い ハサミは 攻めも 守りも 得意。 マケンカニ 同士の 戦いは ボクシングの ようだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ジャブ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "がちんこ" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598434,
				cardmarket: 471419,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [739],
}

export default card
