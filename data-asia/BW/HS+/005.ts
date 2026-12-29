import { Card } from "../../../interfaces"
import Set from "../HS+"

const card: Card = {
	set: Set,
	name: { ja: "マラカッチ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "アップテンポの 踊りと 音で 花の タネを ねらう 天敵の とりポケモンを 追い払うのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "メガドレイン" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "ミサイルばり" },
			damage: "20×",
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569859 },
		},
	],
	rarity: "None",
	dexId: [556],
}

export default card
