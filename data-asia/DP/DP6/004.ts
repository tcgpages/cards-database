import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ハッサム" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ストライク" },
	level: 47,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ハニカムディフェンダー" },
			effect: { ja: "このポケモンにダメージカウンターが6個以上のっているなら、このポケモンがワザによって受けるダメージは、「-40」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "アクセレート" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このワザのダメージで、相手をきぜつさせたなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "ふりぬく" },
			damage: "40+",
			cost: ["Grass", "Grass"],
			effect: { ja: "自分の場にポケパワーを持つポケモンがいないなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690563,
				tcgplayer: 608214,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690563,
				tcgplayer: 608214,
			},
		},
	],
	rarity: "Rare",
	dexId: [212],
}

export default card
