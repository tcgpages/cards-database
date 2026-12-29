import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "ビクティニ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "勝利を もたらす ポケモン。 ビクティニを 連れた トレーナーは どんな 勝負にも 勝てるという。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "しょうりのほし" },
			effect: {
				ja: "自分のポケモンのワザでコインを投げたとき使える。そのコインの結果をすべてなくし、はじめからコインを投げなおす。ビクティニが何匹いても、「しょうりのほし」は自分の番に1回しか使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "アシストパワー" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーをすべて、ベンチポケモン1匹につけ替える。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604826,
				cardmarket: 568196,
			},
		},
	],
	rarity: "None",
	dexId: [494],
}

export default card
