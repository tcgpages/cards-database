import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "レジロック" },
	illustrator: "Kazuaki Aihara",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "ぜんしんが いわで できている。 たたかいで からだが かけても いわを くっつけて なおしてしまう。" },
	stage: "Basic",
	level: 51,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "レジサイクル" },
			effect: {
				ja: "自分のトラッシュに闘エネルギーがあるなら、自分の番に1回使える。自分の手札を2枚トラッシュ。その後、自分のトラッシュの闘エネルギーを1枚、このポケモンにつける。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ストーンエッジ" },
			damage: "40+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698406,
				tcgplayer: 606996,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698406,
				tcgplayer: 606996,
			},
		},
	],
	rarity: "Rare",
	dexId: [377],
}

export default card
