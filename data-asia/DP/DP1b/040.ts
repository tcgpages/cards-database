import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "エレブー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "ていでんの げんいんの はんぶんは エレブーが はつでんしょに あらわれ でんきを たべてしまった ことだ。" },
	stage: "Basic",
	level: 29,

	attacks: [
		{
			name: { ja: "かみなりパンチ" },
			damage: "30+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。ウラなら、自分にも10ダメージ。" },
		},
		{
			name: { ja: "でんげきは" },
			damage: 20,
			cost: ["Lightning", "Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。自分が「エレキッド」から進化しているなら、相手のベンチポケモン1匹にも、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [125],
}

export default card
