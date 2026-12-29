import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "デンチュラ" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "電気を 帯びた お腹の 毛を 飛ばして 攻撃。 毛が 刺さると 三日三晩 全身が 痺れる。" },
	stage: "Stage1",
	evolveFrom: { ja: "バチュル" },

	attacks: [
		{
			name: { ja: "しびればり" },
			damage: 20,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "おいうちショック" },
			damage: "20×",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571937 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [596],
}

export default card
