import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ユクシーLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ユクシー" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "トレードオフ" },
			effect: {
				ja: "自分の番に1回使える。自分の山札のカードを上から2枚見て、どちらか1枚を手札に加える。その後、残りの1枚を、山札の一番下にもどす。このポケモンが特殊状態なら、または、この番に、すでに別の「トレードオフ」を使っていたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "しねんのやいば" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の自分の番、自分は「しねんのやいば」を使えない。" },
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
				cardmarket: 698491,
				tcgplayer: 606942,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 698491 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [480],
}

export default card
