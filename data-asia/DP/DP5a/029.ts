import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ランターン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "しんかいを およぐ ランターンの あかりは すいめんまで とどく。 しんかいのほし と よばれている。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョンチー" },
	level: 43,

	attacks: [
		{
			name: { ja: "エネスプリット" },
			cost: ["Lightning"],
			effect: { ja: "エネルギーがついている相手のポケモン全員に、それぞれ30ダメージ。" },
		},
		{
			name: { ja: "アクアボルト" },
			damage: "60+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分の水エネルギー×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698478,
				tcgplayer: 606907,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698478,
				tcgplayer: 606907,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [171],
}

export default card
