import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "スカタンク" },
	illustrator: "sowsow",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "お腹に 溜めこんだ 臭い 汁を 尻尾から 飛ばして 戦う。 においは 食べ物で 変わるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "スカンプー" },

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ポイズンサークル" },
			damage: 80,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570232 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [435],
}

export default card
