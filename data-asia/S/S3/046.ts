import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "フライゴン" },
	illustrator: "hatachu",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],

	description: { ja: "自らが 巻き起こす 砂嵐の 中心に いるので 滅多に 人前に 現れない ポケモン。" },
	stage: "Stage2",
	evolveFrom: { ja: "ビブラーバ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "すなのめいきゅう" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手のバトルポケモンは、にげられない。" },
		},
	],

	attacks: [
		{
			name: { ja: "デザートゲイザー" },
			damage: 130,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "場に出ている相手のスタジアムをトラッシュする。トラッシュした場合、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568752 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [330],
}

export default card
