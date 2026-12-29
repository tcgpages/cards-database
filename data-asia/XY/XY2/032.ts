import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "エレザード" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "エリマキを 広げて 発電する。 エレザード １匹で 高層ビルで 必要な 電気を 作れるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "エリキテル" },

	attacks: [
		{
			name: { ja: "パラボラチャージ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からエネルギーを2枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "でんこうせっか" },
			damage: "60+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564335,
				tcgplayer: 603360,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564335,
				tcgplayer: 603360,
			},
		},
	],
	rarity: "Rare",
	dexId: [695],
}

export default card
