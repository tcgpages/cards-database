import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ムクホーク" },
	illustrator: "Masahiko Ishii",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "どうもうな せいかくの ポケモン。じぶんよりも からだの おおきい あいてにも かかんに いどみかかる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ムクバード" },
	level: 54,

	attacks: [
		{
			name: { ja: "かそくひこう" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、次の自分の番の終わりまで、自分はワザによるダメージを受けない。" },
		},
		{
			name: { ja: "ブレイブハート" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分にも100ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Holo Rare",
	dexId: [398],
}

export default card
