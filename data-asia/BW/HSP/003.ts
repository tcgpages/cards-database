import { Card } from "../../../interfaces"
import Set from "../HSP"

const card: Card = {
	set: Set,
	name: { ja: "ジャローダ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "頭を 高く 持ち上げて 相手を 威圧する。 強敵と 戦う ときだけ 本気を 出す。" },
	stage: "Stage2",
	evolveFrom: { ja: "ジャノビー" },

	attacks: [
		{
			name: { ja: "つるのムチ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "リーフストーム" },
			damage: 60,
			cost: ["Grass", "Grass"],
			effect: { ja: "自分の草ポケモン全員のHPを、それぞれ「20」ずつ回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 875497 },
		},
		{ type: "holo" },
	],
	rarity: "None",
	dexId: [497],
}

export default card
