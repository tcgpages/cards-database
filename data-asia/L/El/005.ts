import { Card } from "../../../interfaces"
import Set from "../El"

const card: Card = {
	set: Set,
	name: { ja: "シェイミ" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "しゅくふくのかぜ" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。自分のポケモンについているエネルギーを好きなだけ選び、自分のポケモンに好きなようにつけ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "エナジーブルーム" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "エネルギーがついている自分のポケモン全員のHPを、それぞれ「30」ずつ回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 669143,
				tcgplayer: 608700,
			},
		},
	],
	rarity: "None",
	dexId: [492],
}

export default card
