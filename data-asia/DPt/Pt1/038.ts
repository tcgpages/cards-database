import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ライボルト" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "ラクライ" },
	level: 45,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "でんきバリア" },
			effect: { ja: "自分のベンチポケモン全員（「ライボルト」はのぞく）は、ワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "パワーウェーブ" },
			cost: ["Lightning"],
			effect: { ja: "おたがいの場のポケパワーを持つポケモン全員に、それぞれ30ダメージ。" },
		},
		{
			name: { ja: "ゆうでん" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の山札の雷エネルギーを1枚、自分のポケモンにつける。その後、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678625,
				tcgplayer: 607056,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678625,
				tcgplayer: 607056,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [310],
}

export default card
