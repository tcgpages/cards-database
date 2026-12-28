import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "グレイシア" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	level: 42,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "フロストウインド" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、自分のポケモン全員が受ける、相手のワザのダメージは、すべて「-10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "こおりのやいば" },
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。" },
		},
		{
			name: { ja: "アイスバインド" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手プレイヤーが手札を1枚トラッシュしないかぎり、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678104 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678104 },
		},
	],
	rarity: "Rare",
	dexId: [471],
}

export default card
