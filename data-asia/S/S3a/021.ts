import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ゼラオラ" },
	illustrator: "so-taro",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],

	description: { ja: "雷に 匹敵する スピードで 走り 大電圧を 発する ツメで 敵を 八つ裂きにする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とうしのいかずち" },
			damage: "30+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンV・GX」なら、80ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571995 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [807],
}

export default card
