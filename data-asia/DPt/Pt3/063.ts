import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ドンカラス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "ヤミカラス" },
	level: 46,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "あくのそせい" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。相手のベンチに空きがあれば、相手のトラッシュの「たねポケモン」を1枚、ベンチに出す。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ぼうどう" },
			damage: "30+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "おたがいの場の「進化していないポケモン」の数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677614,
				tcgplayer: 607421,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677614,
				tcgplayer: 607421,
			},
		},
	],
	rarity: "Rare",
	dexId: [430],
}

export default card
