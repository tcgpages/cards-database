import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "フリーザー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "雪山で 寒くて 死にそうなとき 目の前に 現れるといわれる 伝説の ポケモン。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Δ（デルタ）プラス" },
			effect: { ja: "このポケモンが、ワザのダメージで相手のポケモンをきぜつさせたなら、サイドを1枚多くとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "つめたいといき" },
			cost: ["Water"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "トライエッジ" },
			damage: "20+",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563625,
				tcgplayer: 603809,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563625,
				tcgplayer: 603809,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [144],
}

export default card
