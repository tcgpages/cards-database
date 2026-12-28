import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ホシガリス" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "ガラルの いたるところに いる。 左右の ほっぺに 木の実を 蓄えていないと 不安。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きまぐれタックル" },
			damage: 40,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568793 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [819],
}

export default card
