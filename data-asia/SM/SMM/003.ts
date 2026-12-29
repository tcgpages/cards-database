import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "クレセリア" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "飛行するときは ベールのような 羽から 光る 粒子を 出す。 三日月の化身と 呼ばれている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "オーロラゲイン" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "ひかりのやいば" },
			damage: 130,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている超エネルギーを、1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564666,
				tcgplayer: 596334,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [488],
}

export default card
