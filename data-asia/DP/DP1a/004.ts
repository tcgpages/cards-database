import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "アゲハント" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "ほそながい くちを つきさして あいての たいえきを すいとる。こうげきてきな せいかく。" },
	stage: "Stage2",
	evolveFrom: { ja: "カラサリス" },
	level: 29,

	attacks: [
		{
			name: { ja: "ふきとばし" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "ギガドレイン" },
			damage: 50,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "相手に与えたダメージぶんのダメージカウンターを、自分からとる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [267],
}

export default card
