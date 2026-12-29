import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "カイリキー" },
	illustrator: "Kazumasa Yasukuni",
	category: "Pokemon",
	hp: 180,
	types: ["Fighting"],

	description: { ja: "４本の 腕で 相手の 手足を 押さえこみ 自由を 奪うと 地平線の 向こうまで 投げ飛ばす。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴーリキー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "きたえたうで" },
			effect: { ja: "このポケモンが使うワザのダメージは、抵抗力と、相手のバトルポケモンにかかっている効果を計算しない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ガッツファイト" },
			damage: 250,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735204 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [68],
}

export default card
