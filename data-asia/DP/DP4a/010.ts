import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ワカシャモ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "１びょうかんに キックを １０ぱつ くりだす あしわざの もちぬし。 するどい なきごえで いかくする。" },
	stage: "Stage1",
	evolveFrom: { ja: "アチャモ" },
	level: 24,

	attacks: [
		{
			name: { ja: "ビルドアップ" },
			damage: 30,
			cost: ["Fire"],
			effect: { ja: "次の自分の番、自分が使うワザの、相手のバトルポケモンに与えるダメージは、すべて「+30」される。" },
		},
		{
			name: { ja: "にどげり" },
			damage: "50×",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698670,
				tcgplayer: 606749,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698670,
				tcgplayer: 606749,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [256],
}

export default card
