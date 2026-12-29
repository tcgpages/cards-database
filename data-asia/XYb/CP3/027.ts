import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ディアンシー" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "魔法のとびらをあけて 今日も 夢色のパーティがはじまる。 秘密のあいことばを教えてあげる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きらめく" },
			cost: ["Fairy"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "ダイヤストーム" },
			damage: 60,
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "自分の妖ポケモン全員のHPを、それぞれ「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563142,
				tcgplayer: 605458,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [719],
}

export default card
