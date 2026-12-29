import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "レジロック" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "体を 作っている 岩石と 同じ 物が 世界中の あらゆる 地層で 見つかっている。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Ω（オメガ）バリア" },
			effect: { ja: "このポケモンは、相手が使うトレーナーズの効果を受けない。（ポケモンのどうぐ・スタジアムはのぞく。）" },
		},
	],

	attacks: [
		{
			name: { ja: "ランドメイカー" },
			cost: ["Fighting"],
			effect: { ja: "自分のトラッシュからスタジアムを2枚選び、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "ストーンエッジ" },
			damage: "80+",
			cost: ["Fighting", "Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602009,
				cardmarket: 553239,
			},
		},
	],
	rarity: "Promo",
	dexId: [377],
}

export default card
