import { Card } from "../../../interfaces"
import Set from "../BGS"

const card: Card = {
	set: Set,
	name: { ja: "トルネロス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "雲のような エネルギー体に 下半身が 包まれている。 時速３００キロで 空を 飛ぶ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エナジーウィール" },
			cost: ["Colorless"],
			effect: { ja: "自分のベンチポケモンについているエネルギーを1個選び、このポケモンにつけ替える。" },
		},
		{
			name: { ja: "ぼうふう" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている基本エネルギーを1個選び、ベンチポケモンにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604913,
				cardmarket: 569327,
			},
		},
	],
	rarity: "None",
	dexId: [641],
}

export default card
