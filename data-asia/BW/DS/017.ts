import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "クリムガン" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 110,
	types: ["Dragon"],

	description: { ja: "狭い 洞穴を 走り回り 獲物を 鋭い ツメで 捕獲。 顔の 皮膚は 岩より 硬い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にらんでかみつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ドラゴンテール" },
			damage: "80×",
			cost: ["Fire", "Water", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569204,
				tcgplayer: 602837,
			},
		},
	],
	rarity: "None",
	dexId: [621],
}

export default card
