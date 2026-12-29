import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ドータクンG" },
	illustrator: "Makoto Imai",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],
	stage: "Basic",
	level: 58,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ギンガスイッチ" },
			effect: {
				ja: "自分の番に1回使える。自分のSPポケモンのエネルギーを1個選び、自分の別のポケモンにつけ替える。その後、このポケモンに、ダメージカウンターを2個のせる。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ねんどうは" },
			damage: 40,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "ダメージカウンターがのっている相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [{ type: "Fire", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678658,
				tcgplayer: 607018,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678658,
				tcgplayer: 607018,
			},
		},
	],
	rarity: "Common",
	dexId: [437],
	suffix: "SP",
}

export default card
