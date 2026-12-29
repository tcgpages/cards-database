import { Card } from "../../../interfaces"
import Set from "../MPS"

const card: Card = {
	set: Set,
	name: { ja: "波導の勇者ルカリオ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "すうひゃくねんの ふういんから よみがえった。 はじまりのきを すくうため はどうをはなつ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はどうだん" },
			damage: 20,
			cost: ["Metal", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
		{
			name: { ja: "インファイト" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザによるダメージは、「+30」される。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566550,
				tcgplayer: 613784,
			},
		},
	],
	rarity: "None",
	dexId: [448],
}

export default card
