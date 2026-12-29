import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ヤミラミ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "洞くつの くらやみに 潜む。 宝石を 食べているうちに 目が 宝石に なってしまった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ジャンクハント" },
			cost: ["Darkness"],
			effect: { ja: "自分のトラッシュから「グッズ」を2枚選び、相手に見せてから、手札に加える。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569276,
				tcgplayer: 601412,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [302],
}

export default card
