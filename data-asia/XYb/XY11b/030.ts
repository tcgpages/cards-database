import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ミカルゲ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "５００年前に 悪さをしたため 要石の ひび割れに 体を つなぎとめられてしまった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あくむ" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "きずであそぶ" },
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のベンチポケモンにのっているダメカンを好きなだけ選び、相手の場のポケモンに好きなようにのせ替える。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562589,
				tcgplayer: 603312,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562589 },
		},
	],
	rarity: "Common",
	dexId: [442],
}

export default card
