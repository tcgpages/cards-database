import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ドクロッグEX" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 170,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "さんばいどく" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。ポケモンチェックのとき、このどくでのせるダメカンの数は3個になる。" },
		},
		{
			name: { ja: "スマッシュアッパー" },
			damage: 80,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564339,
				tcgplayer: 603411,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564339 },
		},
	],
	rarity: "Double rare",
	dexId: [454],
}

export default card
