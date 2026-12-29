import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "トルネロス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],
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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570044,
				tcgplayer: 600838,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 570044,
				tcgplayer: 600838,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [641],
}

export default card
