import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "プラスル" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "火花の ボンボンを 作って 仲間を 応援する。 電柱から 電気を 吸い取る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ハンドプラス" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札から基本エネルギーを1枚選び、トラッシュする。その後、自分の山札を2枚引く。" },
		},
		{
			name: { ja: "でんきしっぽ" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564084,
				tcgplayer: 603513,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564084 },
		},
	],
	rarity: "Common",
	dexId: [311],
}

export default card
