import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ルチャブル" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "体格は 小柄だが カイリキーや ハリテヤマなど 大きな ポケモンと 互角に 戦う テクニシャン。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "シャイニングスピリッツ" },
			effect: { ja: "このポケモンが使うワザのダメージは、弱点・抵抗力の計算をしない。" },
		},
	],

	attacks: [
		{
			name: { ja: "フライングプレス" },
			damage: 60,
			cost: ["Fighting"],
			effect: { ja: "相手のバトルポケモンが「ポケモンEX」でないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564115,
				tcgplayer: 603474,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564115 },
		},
	],
	rarity: "Rare",
	dexId: [701],
}

export default card
