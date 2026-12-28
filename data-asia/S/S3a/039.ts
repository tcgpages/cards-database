import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ジガルデ" },
	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],

	description: { ja: "すべての ジガルデ・セルが 集まり 誕生する。 生態系を 乱すものを 武力で 鎮める。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ビーム" },
			damage: 30,
			cost: ["Fighting"],
		},
		{
			name: { ja: "コアリベンジャー" },
			damage: "80+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のサイドの残り枚数が、相手のサイドの残り枚数より多いなら、80ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571996 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [718],
}

export default card
