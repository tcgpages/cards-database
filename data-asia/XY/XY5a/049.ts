import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ドリュウズ" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 110,
	types: ["Metal"],

	description: { ja: "地下 １００メートルに 迷路の ような 巣穴を 作る。 地下鉄の トンネルに 穴を 開けてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "モグリュー" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Ω（オメガ）連打" },
			effect: { ja: "このポケモンは、ワザを2回連続で使える。（1回目で相手のバトルポケモンがきぜつしたなら、次のポケモンが出た後、2回目を使う。）" },
		},
	],

	attacks: [
		{
			name: { ja: "ほじくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からエネルギーを2枚まで選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "マッハクロ−" },
			damage: 50,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563883,
				tcgplayer: 603664,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563883,
				tcgplayer: 603664,
			},
		},
	],
	rarity: "Rare",
	dexId: [530],
}

export default card
