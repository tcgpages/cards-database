import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ランターン" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "ランターンのだす ひかりは 5000メートルの ふかさ からでも すいめんまで とどくほど あかるい。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョンチー" },

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			damage: 20,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "エネリフレクト" },
			damage: 60,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個、自分のベンチポケモンにつけ替える。［自分のベンチポケモンがいないなら、この効果はなくなる。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669019,
				tcgplayer: 608813,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669019 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669019 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669019 },
		},
	],
	rarity: "Rare",
	dexId: [171],
}

export default card
