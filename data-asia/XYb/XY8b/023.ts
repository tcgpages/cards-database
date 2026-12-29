import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "コイル" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "空中に 浮いたまま 移動して 左右の ユニットから 電磁波などを 放射する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ビリビリはつでん" },
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ピッカリだま" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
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
				cardmarket: 563406,
				tcgplayer: 604088,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563406 },
		},
	],
	rarity: "Common",
	dexId: [81],
}

export default card
