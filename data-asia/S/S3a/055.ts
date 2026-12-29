import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ルギア" },
	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "海の神様と 伝えられる ポケモン。 嵐の 夜 姿を 見たという 話が 伝えられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かぜおこし" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ウインドプレッシャー" },
			damage: 250,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の手札が5枚以下なら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571947 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [249],
}

export default card
