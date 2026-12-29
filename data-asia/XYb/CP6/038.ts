import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "マルマイン" },
	illustrator: "Keiji Kinebuchi",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "すこしの 刺激に 反応して 爆発する。 バクダンボールという あだなで 恐がられて いる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビリリダマ" },
	level: 40,

	abilities: [
		{
			type: "Ability",
			name: { ja: "エネエネサンダー" },
			effect: {
				ja: "この特性は、自分の番に1回使える。このポケモンをきぜつさせ、このカードを特殊エネルギーとして自分の雷ポケモンにつける（このカード以外のカードはすべてトラッシュする）。このカードは、ポケモンについているかぎり雷エネルギー2個ぶんとしてはたらく。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ヘッドボルト" },
			damage: 70,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562494,
				tcgplayer: 606102,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [101],
}

export default card
