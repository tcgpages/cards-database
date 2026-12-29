import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ドクロッグ" },
	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: { ja: "跳ねるように 敵に 近づくと 毒のツメで えぐるように 打つ！ かすり傷でも 相手は ＫＯだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "グレッグル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ポイズンアップ" },
			effect: { ja: "このポケモンがいるかぎり、相手のバトルポケモンは、どくでのせるダメカンの数が2個多くなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "どくのツメ" },
			damage: 70,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568550 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [454],
}

export default card
